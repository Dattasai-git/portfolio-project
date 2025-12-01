from flask import Flask, template_rendered, render_template

app = Flask(__name__,
           template_folder="/ui/html/",
           static_folder="/ui/static/"
)

@app.get("/")
def home_page():
    return render_template("nav_bar.html")


if __name__ == "__main__":
    app.run(debug=True)