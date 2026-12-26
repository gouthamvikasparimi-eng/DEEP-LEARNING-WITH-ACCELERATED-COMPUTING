ROADVISION — REAL-TIME TRAFFIC SIGN RECOGNITION WEBSITE

CONTENTS
- index.html: Website structure and content
- style.css: Responsive layout and visual design
- script.js: Camera preview and sample classification interactions

HOW TO RUN
1. Extract the ZIP file.
2. Open the extracted folder.
3. For the best camera support, run the site through a local server:
   - If Python is installed, open a terminal in this folder and run:
       python -m http.server 8000
   - Open http://localhost:8000 in your browser.
4. Click "Start camera" and allow camera permission.
5. Choose a sample sign and click "Run demo classification" to preview the result panel.

IMPORTANT
This is a front-end website demonstration. It includes a functional browser camera preview and sample traffic-sign result states. It does not include a trained CNN, automatic sign detection, TensorFlow inference, or actual real-time recognition.

To make it a full AI project, connect a trained TensorFlow/Keras model through a backend (for example, Python Flask or FastAPI). The backend should receive frames, preprocess them with OpenCV, run detection/classification, and return the predicted class and confidence to the browser.

The camera API generally requires HTTPS or localhost.
