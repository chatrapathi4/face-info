import face_recognition
from sklearn import svm
import os
import pickle

X = []
y = []
for filename in os.listdir("known_faces"):
    if filename.endswith(".jpg") or filename.endswith(".png") or filename.endswith(".jpeg"):
        image = face_recognition.load_image_file(f"known_faces/{filename}")
        encoding = face_recognition.face_encodings(image)[0]
        X.append(encoding)
        y.append(os.path.splitext(filename)[0])

clf = svm.SVC(gamma='scale')
clf.fit(X, y)

with open("svc_classifier.pkl", "wb") as f:
    pickle.dump(clf, f)
