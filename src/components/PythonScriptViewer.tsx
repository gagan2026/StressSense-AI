import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

const PYTHON_SCRIPT = `
import pandas as pd
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import confusion_matrix, classification_report
import cv2
from deepface import DeepFace
import streamlit as st

# 1. Multi-Model Data Generation / Load
# Columns: heart_rate, accelerometer, self_report (1-10), emotion_score (0-1), stress_level
# We simulate a dataset with 4 categories for emotions: happy, neutral, sad, angry/fear
def generate_multimodal_data():
    np.random.seed(42)
    n = 1000
    hr = np.random.normal(75, 15, n)
    acc = np.random.uniform(0, 5, n)
    self_report = np.random.randint(1, 11, n)
    # Emotion scores mapped: 0: Happy/Neutral, 1: Sad/Fear/Angry
    emotion_scores = np.random.uniform(0, 1, n)
    
    # Stress Logic: Higher score means more stress
    # Stress Index = Combined features
    stress_index = (hr/100) + (self_report/10) + (emotion_scores * 2) - (acc * 0.2)
    
    stress_levels = []
    for s in stress_index:
        if s < 1.2: stress_levels.append(0)    # Low
        elif s < 2.0: stress_levels.append(1)  # Medium
        else: stress_levels.append(2)          # High
        
    return pd.DataFrame({
        'heart_rate': hr, 'accelerometer': acc, 
        'self_report': self_report, 'emotion_score': emotion_scores,
        'stress_level': stress_levels
    })

df = generate_multimodal_data()

# 2. Preprocessing
features = ['heart_rate', 'accelerometer', 'self_report', 'emotion_score']
scaler = StandardScaler()
X = scaler.fit_transform(df[features])
y = df['stress_level']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 3. Model Training
rf = RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42)
rf.fit(X_train, y_train)

# 4. Evaluation
y_pred = rf.predict(X_test)
print(classification_report(y_test, y_pred))

# 5. INTEGRATED EMOTION DETECTION FUNCTION (DeepFace)
def get_emotion_score(frame):
    try:
        results = DeepFace.analyze(frame, actions=['emotion'], enforce_detection=False)
        dominant_emotion = results[0]['dominant_emotion']
        # Map emotions to a 'stress burden' score 0-1
        stressful_emotions = {'angry': 0.9, 'fear': 0.8, 'disgust': 0.7, 'sad': 0.6, 'neutral': 0.3, 'surprise': 0.4, 'happy': 0.1}
        return stressful_emotions.get(dominant_emotion, 0.5)
    except:
        return 0.5

# 6. OPTIONAL STREAMLIT UI (Simulation)
def streamlit_ui():
    st.title("Multi-Model Stress Detection")
    
    # Inputs
    hr = st.slider("Heart Rate (BPM)", 40, 180, 75)
    acc = st.slider("Accelerometer (g)", 0.0, 5.0, 0.5)
    sr = st.slider("How stressed do you FEEL? (1-10)", 1, 10, 5)
    
    # Webcam input for emotion
    img_file = st.camera_input("Capture Face for Emotion Analysis")
    emotion_score = 0.5
    
    if img_file:
        file_bytes = np.asarray(bytearray(img_file.read()), dtype=np.uint8)
        opencv_image = cv2.imdecode(file_bytes, 1)
        emotion_score = get_emotion_score(opencv_image)
        st.write(f"Detected Emotional Stress Score: {emotion_score:.2f}")

    # Predict
    input_scaled = scaler.transform([[hr, acc, sr, emotion_score]])
    pred = rf.predict(input_scaled)[0]
    levels = {0: "Low", 1: "Medium", 2: "High"}
    
    st.header(f"Final Predicted Stress: {levels[pred]}")

# if __name__ == "__main__":
#     streamlit_ui()
`;

export const PythonScriptViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PYTHON_SCRIPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="python-script-viewer" className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-800/50 border-b border-slate-700">
        <div className="flex items-center gap-2 text-slate-300 font-mono text-sm">
          <Terminal size={16} />
          <span>stress_model_training.py</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors text-xs font-medium"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="text-slate-300 font-mono text-sm leading-relaxed">
          <code>{PYTHON_SCRIPT}</code>
        </pre>
      </div>
    </div>
  );
};
