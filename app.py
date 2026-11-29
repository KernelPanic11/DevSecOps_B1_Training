from flask import Flask, render_template, jsonify
import requests

monSite = Flask(__name__)


# Page Principale
@monSite.route("/")
def homePage():
    return render_template("index.html")


@monSite.route("/catfacts")
def catfactsPage():
    return render_template("catfacts.html")

@monSite.route("/catfacts/api")
def get_catfacts():
    newCatFact = requests.get("https://catfact.ninja/fact").json()
    return jsonify(newCatFact)


@monSite.route("/pokeapi")
def pokeapiPage():
    return render_template("pokeapi.html")

@monSite.route("/pokeapi/api")
def get_pokeapi():
    newPkmn = requests.get("https://pokeapi.co/api/v2/pokemon/onix").json()
    return jsonify(newPkmn)


@monSite.route("/creature")
def creaturePage():
    return render_template("creature.html")


monSite.run(debug=True)
