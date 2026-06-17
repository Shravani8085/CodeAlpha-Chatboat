from flask import Flask, render_template, request, jsonify
from chatbot import get_response

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("index.html")

# Chatbot API
@app.route("/get", methods=["POST"])
def chatbot_response():
    user_message = request.json.get("message")
    response = get_response(user_message)
    return jsonify({"response": response})

if __name__ == "__main__":
    app.run(debug=True)