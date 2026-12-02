# Mes enceintes


Why this app?
The official SoundTouch app kept asking for heavy updates, and since Bose shut down the SoundTouch cloud in May 2026, nobody knows how long it will keep working. Mes enceintes / My speakers talks directly to your speakers over your home Wi-Fi, so your older SoundTouch speakers keep working no matter what happens to the official app.


Une petite appli iPhone pour piloter les enceintes **Bose SoundTouch** en un clic : grouper les enceintes, les faire jouer ensemble et régler le volume de chacune. Le tout **sans le cloud Bose**, qui a été arrêté en mai 2026.

*English version below.*

<img src="docs/capture.png" alt="Capture de l'appli" width="320">

## Ce que fait l'appli

- **Retrouve les enceintes** SoundTouch sur le Wi-Fi de la maison.
- **Groupes en un clic** : enregistre tes combinaisons (« Salon + Cuisine »…), puis un appui suffit pour les activer.
- **Toutes ensemble / Tout séparer** en un appui.
- **Volume par enceinte**, y compris à l'intérieur d'un groupe, avec un **volume du groupe** qui monte ou baisse toutes les enceintes en gardant l'écart entre elles.
- **Ajouter / retirer** une enceinte d'un groupe, **couper le son**, **allumer / éteindre**.
- Affiche ce qui joue (Spotify, AirPlay, Bluetooth…).

## Pourquoi c'est indépendant de Bose

L'appli parle **directement aux enceintes**, sur le réseau local (API web SoundTouch, port 8090), que Bose a documentée publiquement. Elle ne passe ni par Internet ni par les serveurs Bose. Elle continue donc de marcher tant que l'iPhone et les enceintes sont sur le même Wi-Fi.

## Installation

1. Installe **[Scriptable](https://apps.apple.com/app/id1405459188)** (gratuit) depuis l'App Store et ouvre-le une première fois.
2. Télécharge le fichier **`Mes enceintes.js`** et enregistre-le dans **iCloud Drive › Scriptable** (via l'app Fichiers).
3. Dans Scriptable, touche **Mes enceintes** pour lancer l'appli.
4. **Important** : quand l'iPhone demande l'accès au réseau local, réponds **Autoriser**. Si tu l'as refusé : Réglages › Confidentialité et sécurité › Réseau local › active **Scriptable**.
5. La recherche des enceintes prend une quinzaine de secondes.

### En un clic depuis l'écran d'accueil

Appui long sur l'écran d'accueil › **+** › **Scriptable** › petit widget. Puis appui long sur le widget › *Modifier le widget* :
- **Script** : Mes enceintes
- **When Interacting** : Run Script

## Utilisation

- Dans un groupe, lance la musique (Spotify Connect, AirPlay ou Bluetooth) sur l'enceinte marquée **♪ musique ici** : les autres la suivent.
- La recherche automatique explore les réseaux les plus courants (`192.168.1.x`, `192.168.0.x`). Si une enceinte n'est pas trouvée, utilise **Ajouter une enceinte par son adresse IP**. L'adresse se trouve dans la liste des appareils connectés de ta box.

## Pour les développeurs

```
Mes enceintes.js     ← le fichier à installer (généré)
src/script.js        ← logique Scriptable : appels aux enceintes, groupes, widget
src/interface.html   ← l'interface (HTML/CSS/JS) affichée dans la WebView
build.py             ← assemble les deux fichiers en « Mes enceintes.js »
```

Après une modification dans `src/`, régénère le script avec :

```
python3 build.py
```

Fonctionnement : l'interface tourne dans une WebView Scriptable et dépose ses demandes dans une file. Le script la relève régulièrement, envoie les requêtes HTTP aux enceintes (`/info`, `/volume`, `/getZone`, `/setZone`, `/addZoneSlave`, `/removeZoneSlave`, `/nowPlaying`, `/key`) et renvoie les réponses à la page. Les enceintes et les groupes enregistrés sont stockés sur l'iPhone, dans `soundtouch-config.json` (dossier Documents de Scriptable).

Testé avec des **SoundTouch 10**. Les autres modèles SoundTouch utilisent la même API et devraient fonctionner aussi.

## Avertissement

Projet personnel, sans lien avec Bose Corporation. « Bose » et « SoundTouch » sont des marques de Bose Corporation.

## Licence

[MIT](LICENSE)

---

## English

**Mes enceintes** ("My speakers") is a small iPhone app, built with [Scriptable](https://scriptable.app), to control **Bose SoundTouch** speakers without the Bose cloud (shut down in May 2026). It talks directly to the speakers over the local network using the public SoundTouch Web API (port 8090).

Features: speaker discovery, one-tap saved groups, play-everywhere / ungroup-all, per-speaker volume inside a group, a group volume slider that keeps relative levels, mute, power, now playing.

**Install:** get Scriptable, save `Mes enceintes.js` to *iCloud Drive › Scriptable*, run it, and **allow Local Network access** when iOS asks (Settings › Privacy & Security › Local Network › Scriptable). The interface is in French.

Tested with SoundTouch 10. Not affiliated with Bose Corporation. MIT licensed.
