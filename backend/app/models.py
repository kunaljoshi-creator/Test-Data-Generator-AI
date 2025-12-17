from pydantic import BaseModel, Field
from typing import List, Dict, Any, Union

class GenerateRequest(BaseModel):
    schema_input: Union[str, Dict[str, Any]] = Field(..., description="The schema definition (JSON, SQL, etc.)")
    requirement: str = Field(..., description="Natural language requirement for test data")
    count: int = Field(default=5, description="Number of test cases to generate")
    type: str = Field(default="VALID", description="Type of test data: VALID, INVALID, BOUNDARY, SECURITY, STRESS")

class GenerateResponse(BaseModel):
    test_mode: str
    test_cases: List[Dict[str, Any]]
