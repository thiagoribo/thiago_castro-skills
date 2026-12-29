#!/usr/bin/env python3
"""
Readability check for English landing page copy.

Reports Flesch Reading Ease, Flesch-Kincaid Grade Level, average sentence
length, and the "difficult" words (3+ syllables) that most raise the grade.
Target for landing pages: grade <= 7 (Unbounce 2024 benchmark found 5th-7th
grade copy converted best).

Usage:
    python readability.py copy.txt
    echo "Your copy here." | python readability.py
"""
import re
import sys
from collections import Counter

# Common long words that read easily; don't flag them as difficult.
EASY_LONG = {
    "everyone", "everything", "anyone", "anything", "another", "already",
    "however", "together", "company", "family", "area", "idea", "video",
    "easily", "really", "probably", "every", "minutes", "instructor",
    "instructors", "dental", "assistant", "assistants",
}


def syllables(word: str) -> int:
    w = word.lower()
    w = re.sub(r"[^a-z]", "", w)
    if not w:
        return 0
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    groups = re.findall(r"[aeiouy]{1,2}", w)
    return max(1, len(groups))


def analyze(text: str) -> dict:
    sentences = [s for s in re.split(r"[.!?]+(?:\s|$)|\n{2,}", text) if re.search(r"[A-Za-z]", s)]
    words = re.findall(r"[A-Za-z][A-Za-z'\-]*", text)
    n_s, n_w = max(1, len(sentences)), max(1, len(words))
    sylls = [syllables(w) for w in words]
    n_syl = sum(sylls)
    fre = 206.835 - 1.015 * (n_w / n_s) - 84.6 * (n_syl / n_w)
    fk = 0.39 * (n_w / n_s) + 11.8 * (n_syl / n_w) - 15.59
    hard = Counter(
        w.lower() for w, s in zip(words, sylls)
        if s >= 3 and w.lower() not in EASY_LONG
    )
    long_sentences = [s.strip() for s in sentences if len(s.split()) > 20]
    return {
        "words": len(words),
        "sentences": len(sentences),
        "avg_sentence_len": n_w / n_s,
        "flesch_reading_ease": fre,
        "fk_grade": fk,
        "difficult_words": hard.most_common(15),
        "long_sentences": long_sentences[:5],
    }


def main():
    text = open(sys.argv[1], encoding="utf-8").read() if len(sys.argv) > 1 else sys.stdin.read()
    r = analyze(text)
    grade = r["fk_grade"]
    verdict = "OK (<= 7)" if grade <= 7 else ("Borderline (7-9)" if grade <= 9 else "Too complex (> 9)")
    print(f"Words: {r['words']} | Sentences: {r['sentences']} | Avg sentence: {r['avg_sentence_len']:.1f} words")
    print(f"Flesch Reading Ease: {r['flesch_reading_ease']:.0f} (higher = easier; aim 70+)")
    print(f"Flesch-Kincaid Grade: {grade:.1f} -> {verdict}")
    if r["difficult_words"]:
        print("Difficult words (3+ syllables):", ", ".join(f"{w}({c})" for w, c in r["difficult_words"]))
    if r["long_sentences"]:
        print("Sentences over 20 words:")
        for s in r["long_sentences"]:
            print(f"  - {s[:140]}")


if __name__ == "__main__":
    main()
