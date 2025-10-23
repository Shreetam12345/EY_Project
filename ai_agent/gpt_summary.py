def generate_summary(results):
    """
    Generate a concise human-readable summary of validation results.
    For demo: can be template-based.
    Later: replace with GPT/LLaMA API call.
    """
    total = len(results)
    valid = sum(1 for r in results if r['validation_score'] > 0.8)
    manual = total - valid
    summary = f"Out of {total} providers, {valid} passed validation. {manual} require manual review."
    return summary
