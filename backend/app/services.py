import json
from pathlib import Path
from typing import Dict, Any
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from app.core.config import settings
from app.models import GenerateResponse

def get_llm():
    if not settings.OPENROUTER_API_KEY:
        raise ValueError("OPENROUTER_API_KEY not found in environment variables.")
    
    return ChatOpenAI(
        base_url="https://openrouter.ai/api/v1",
        api_key=settings.OPENROUTER_API_KEY,
        model=settings.OPENROUTER_MODEL,
        temperature=0.7,
        max_tokens=4096,
    )

def generate_test_data(schema: str, requirement: str, count: int, data_type: str) -> Dict[str, Any]:
    try:
        llm = get_llm()
        
        parser = JsonOutputParser(pydantic_object=GenerateResponse)
        
        system_prompt_path = Path(__file__).parent / "prompts" / "system_prompt.txt"
        user_prompt_path = Path(__file__).parent / "prompts" / "user_prompt.txt"
        
        system_prompt = system_prompt_path.read_text()
        user_prompt = user_prompt_path.read_text()

        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("user", user_prompt),
        ])

        chain = prompt | llm | parser

        result = chain.invoke({
            "schema": schema,
            "requirement": requirement,
            "data_type": data_type,
            "count": count,
            "format_instructions": parser.get_format_instructions()
        })
        
        return result

    except Exception as e:
        print(f"Error generating data: {e}")
        return {
            "test_mode": "ERROR",
            "test_cases": [{"error": f"Error generating data: {str(e)}"}]
        }
