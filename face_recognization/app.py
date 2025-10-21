from flask import Flask, request, jsonify
from flask_cors import CORS
import face_recognition
import numpy as np
import io
import pickle
import json

app = Flask(__name__)
CORS(app)

# Load trained classifier
with open("svc_classifier.pkl", "rb") as f:
    clf = pickle.load(f)

# Load person details mapping
with open("details.json") as f:
    details = json.load(f)

@app.route("/recognize", methods=["POST"])
def recognize():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    if not file.filename:
        return jsonify({"error": "Empty filename"}), 400

    img_bytes = file.read()
    img = face_recognition.load_image_file(io.BytesIO(img_bytes))

    face_locations = face_recognition.face_locations(img)
    face_encodings = face_recognition.face_encodings(img, face_locations)

    results = []

    for face_encoding, face_location in zip(face_encodings, face_locations):
        # Predict person using trained classifier
        try:
            name = clf.predict([face_encoding])[0]
        except Exception:
            name = "Unknown"

        # Get detailed info or empty dict if not found
        info = details.get(name, {})

        results.append({
            "name": name,
            "location": face_location,
            "details": info
        })

    return jsonify({"results": results})

if __name__ == "__main__":
    app.run(debug=True)
