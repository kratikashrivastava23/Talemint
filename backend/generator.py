import requests
import time
import re
from typing import Dict, Any

# Ollama configuration
OLLAMA_URL = "http://localhost:11434/api/generate"
DEFAULT_TIMEOUT = 180  # seconds


def ollama_generate(model: str, prompt: str) -> str:
    payload = {
        "model": model,
        "prompt": prompt,
        "stream": False,
        "options": {
            "temperature": 0.4,
            "top_p": 0.9
        }
    }

    try:
        resp = requests.post(OLLAMA_URL, json=payload, timeout=DEFAULT_TIMEOUT)
    except Exception as e:
        raise Exception(f"[ollama_generate] connection error: {e}")

    if resp.status_code != 200:
        raise Exception(f"[ollama_generate] bad status {resp.status_code}: {resp.text[:1000]}")

    try:
        result = resp.json()
    except Exception as e:
        raise Exception(f"[ollama_generate] invalid json: {e}")

    if isinstance(result, dict) and "response" in result:
        return result["response"]

    return str(result)


def mock_generate(system_prompt: str, user_prompt: str = "", length_words: int = 40) -> Dict[str, Any]:
    story = (
        f"{system_prompt}\n\n{user_prompt}\n\n"
        f"(MOCK STORY — approx {length_words} words)"
    )

    choices = [
        "Continue forward",
        "Change direction",
        "Observe carefully"
    ]

    return {"text": story, "choices": choices}


def generate_text(
    system_prompt: str,
    story_so_far: str,
    stage: str = "start",
    length_words: int = 40,
    use_mock: bool = False,
    model: str = "phi3:mini"
) -> Dict[str, Any]:

    system_prompt = system_prompt or ""
    story_so_far = story_so_far or ""

    if use_mock:
        return mock_generate(system_prompt, story_so_far, length_words)

    # 🔴 IMPORTANT PROMPT: story only, choices included but structured
    prompt = (
        f"{system_prompt}\n\n"
        f"Story so far:\n{story_so_far}\n\n"
        f"Continue the story in about {length_words} words.\n"
        f"At the END, provide 2–4 choices in this EXACT format:\n"
        f"Choice 1: <text>\n"
        f"Choice 2: <text>\n"
        f"(Do not add anything else after the choices.)"
    )

    try:
        start_ts = time.time()
        ai_raw = ollama_generate(model, prompt)
        print(f"[generate_text] ollama_generate finished in {time.time() - start_ts:.2f}s")
    except Exception as e:
        print("[generate_text] Ollama failed, falling back to mock:", e)
        return mock_generate(system_prompt, story_so_far, length_words)

    # Normalize output
    text = ai_raw if isinstance(ai_raw, str) else str(ai_raw)

    # 🟣 EXTRACT AI-GENERATED CHOICES
    choice_matches = re.findall(r"Choice\s*\d+\s*:\s*(.+)", text)

    if choice_matches:
        choices = [c.strip() for c in choice_matches]

        # Remove choices from story text
        text = re.sub(r"Choice\s*\d+\s*:\s*.+", "", text).strip()
    else:
        # Fallback if AI fails to give choices
        choices = [
            "Take a bold action",
            "Proceed cautiously",
            "Change direction"
        ]

    return {
        "text": text,
        "choices": choices
    }
