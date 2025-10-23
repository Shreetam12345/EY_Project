from gpt_summary import generate_summary

def validation_pipeline(file_path):
    """
    Main validation function.
    Returns:
        results: list of dicts (raw data + scores + actions)
        summary: string (human-readable)
    """
    data = read_excel(file_path)  # utils.py
    
    results = []
    for provider in data:
        result = {}
        result['id'] = provider['id']
        result['validation_score'] = 0

        # Internet profile
        result['profile_score'] = validate_profile(provider)  # lightweight NLP
        # Address
        result['address_score'] = validate_address(provider)  # Google Maps API
        # Email / Phone
        result['contact_valid'] = validate_contact(provider)
        # License
        result['license_valid'] = validate_license(provider)
        # Specialty / credential
        result['specialty_score'] = validate_specialty(provider)
        
        # Combine scores
        result['validation_score'] = compute_overall_score(result)
        # Missing fields
        result['missing_fields'] = get_missing_fields(provider)
        # Action needed
        result['action_needed'] = determine_action(result)
        
        results.append(result)

    # Generate summary using GPT or template
    summary = generate_summary(results)  # gpt_summary.py

    return results, summary
