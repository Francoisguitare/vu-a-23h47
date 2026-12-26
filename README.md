# Vu à 23 h 47

Un téléphone allumé, sur le banc d'un abribus, une nuit de pluie. À qui est-il ?

Jeu d'enquête narratif en français, pour téléphone et ordinateur, dans l'esprit de *A Normal Lost Phone* et *Another Lost Phone* (Accidental Queens, sans lien avec le studio). On fouille les messages, les photos, les notes et le répondeur, on déduit les codes, et on reconstitue ce qui s'est passé. Environ une heure. Six fins.

Thèmes : deuil, accident, maladie d'Alzheimer.

## Jouer

Ouvrir `index.html` dans un navigateur, ou servir le dossier : `python3 -m http.server`. Aucune installation. La partie se sauvegarde sur l'appareil.

## Les fichiers

- `js/histoire.js` : tout le texte (messages, courriers, journal, carnet, codes, indices, transcriptions). C'est là qu'on modifie l'histoire. **Attention, il dévoile tout.**
- `js/jeu.js` : le téléphone, les verrous, la progression, le dernier acte et les fins.
- `js/son.js` : musique, pluie, voix, bruits d'interface.
- `outils/musiques.py` : compose et mixe la bande-son (échantillons npm `tonejs-instrument-*-mp3` et banque FluidR3 GM, tous deux sous licence MIT). Les enregistrements bruts des voix ne sont pas dans le dépôt.
- `outils/scenes.html`, `photos.js`, `grain.py` : dessinent les images du jeu.

Voix de synthèse : ElevenLabs.
