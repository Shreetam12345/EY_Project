from validation_pipeline import validation_pipeline

def main(file_path):
    results, summary = validation_pipeline(file_path)
    
    # Return both results (for DB) and summary (for frontend)
    return {
        "results": results,
        "summary": summary
    }

# if __name__ == "__main__":
#     file_path = "sample_provider_data.xlsx"
#     output = main(file_path)
#     print(output['summary'])
