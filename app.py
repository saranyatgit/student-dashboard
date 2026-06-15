from flask import Flask, jsonify, request
from flask_cors import CORS
from db import get_connection

app = Flask(__name__)
CORS(app)




@app.route("/")
def home():
    return "Student Portal Backend Running"



@app.route("/activities", methods=["GET"])
def get_activities():

    conn = get_connection()

    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM activities"
    )

    activities = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(activities)




@app.route("/activities", methods=["POST"])
def add_activity():

    data = request.get_json()

    activity_name = data["activity_name"]

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO activities(activity_name)
        VALUES(%s)
        """,
        (activity_name,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Activity Added Successfully"
    })

@app.route("/activities/<int:id>", methods=["PUT"])
def update_activity(id):

    data = request.get_json()

    status = data["status"]

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        UPDATE activities
        SET status=%s
        WHERE activity_id=%s
        """,
        (status, id)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Activity Updated"
    })


@app.route("/activities/<int:id>", methods=["DELETE"])
def delete_activity(id):

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        DELETE FROM activities
        WHERE activity_id=%s
        """,
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Activity Deleted Successfully"
    })




@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    username = data["username"]
    password = data["password"]

    conn = get_connection()

    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT *
        FROM users
        WHERE username=%s
        AND password=%s
        """,
        (username, password)
    )

    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if user:

        return jsonify({
            "success": True,
            "message": "Login Successful"
        })

    return jsonify({
        "success": False,
        "message": "Invalid Username or Password"
    })



if __name__ == "__main__":
    app.run(debug=True)