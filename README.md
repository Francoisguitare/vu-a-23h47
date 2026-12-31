# Dernière chance

Un téléphone sonne dans la nuit. Tu décroches.

Jeu d'enquête en français, à jouer sur téléphone ou sur ordinateur : **https://francoisguitare.github.io/vu-a-23h47/**

- Rien à installer, rien à payer, aucun compte.
- Mets un casque : la musique, les voix et les bruits comptent.
- La partie s'enregistre toute seule, sur l'appareil.
- Une petite main rouge, en bas de l'écran, montre toujours la suite. Touche-la, elle t'y emmène.
- Sur téléphone, « Ajouter à l'écran d'accueil » permet d'y jouer en plein écran.

Dans l'esprit de *A Normal Lost Phone* et *Another Lost Phone* (Accidental Queens), sans lien avec le studio.

## Attention

Tout ce qui raconte l'histoire est encodé, pour qu'on ne la lise pas par accident en se promenant dans les fichiers. Après avoir joué :

- `python3 outils/ouvre.py` écrit le programme en clair dans `jeu-en-clair.js` ;
- `atelier/atelier.zip` contient les sources lisibles, de quoi modifier le jeu et tout reconstruire. **Il dévoile tout, dès la première page.**

## Lancer le jeu chez soi

`python3 -m http.server` dans ce dossier, puis http://localhost:8000.

## Fabrication

- Images : modélisées et rendues pour le jeu avec Blender ; personnages faits avec MakeHuman.
- Musique et bruitages : composés et calculés pour le jeu, avec la banque de sons Fluid R3 GM (licence MIT).
- Voix : synthèse ElevenLabs. Toute ressemblance serait fortuite.
- Polices : Anybody, Radio Canada Big, Covered By Your Grace (licence OFL), Ultra, Permanent Marker, Special Elite (licence Apache 2.0). Voir `polices/LICENCES.txt`.
