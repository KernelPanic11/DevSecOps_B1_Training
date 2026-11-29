from flask import Flask, render_template
import requests

monSite = Flask(__name__)


# Page Principale
@monSite.route("/")
def homePage():
    return render_template("index.html")


@monSite.route("/catfacts")
def catfactsPage():
    return render_template("catfacts.html")


@monSite.route("/pokeapi")
def pokeapiPage():
    return render_template("pokeapi.html")


@monSite.route("/creature")
def creaturePage():
    return render_template("creature.html")


monSite.run(debug=True)
