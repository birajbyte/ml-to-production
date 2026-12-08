from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd 
import joblib

app = FastAPI()

model = joblib.load('student_model.plk')
scaler = joblib.load('student_scaler.plk')

class Student(BaseModel):
    hours_studied: float
    attendance:int
    prev_marks:float

@app.get('/')
def home():
    return {'message':"Student Pass or Fail Prediction ready"}
@app.post('/predict')
def predict(data:Student):

    input = pd.DataFrame([{
        'hours_studied':data.hours_studied,
        'attendance':data.attendance,
        'prev_marks':data.prev_marks

    }])
    scaled_data = scaler.transform(input)
    prediction = model.predict(scaled_data)[0]#output is single data in list

    return {
        'prediction':int(prediction),
        'result': 'Pass' if prediction == 1 else 'Fail'
    }


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


