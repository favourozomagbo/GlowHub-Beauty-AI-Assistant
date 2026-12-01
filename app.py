import os
import requests
from flask import Flask, request, jsonify, send_from_directory
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

MAKE_WEBHOOK_URL = os.getenv("MAKE_WEBHOOK_URL")


@app.route("/")
def home():
    return send_from_directory(".", "index.html")


@app.route("/<path:filename>")
def serve_files(filename):
    return send_from_directory(".", filename)


@app.route("/chat", methods=["POST"])
def chat():
    if not MAKE_WEBHOOK_URL:
        return jsonify({"error": "Webhook URL is missing"}), 500

    data = request.get_json()

    try:
        response = requests.post(
            MAKE_WEBHOOK_URL,
            json=data,
            timeout=60
        )

        print("Make status:", response.status_code)
        print("Make response:", response.text)

        return response.text, response.status_code, {
            "Content-Type": response.headers.get(
                "Content-Type", "text/plain"
            )
        }

    except requests.RequestException as error:
        print("Connection error:", error)
        return jsonify({"error": "Unable to connect to Make.com"}), 502

        
if __name__ == "__main__":
    app.run(debug=True)