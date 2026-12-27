# Écrit le programme du jeu en clair. Attention : toute l'histoire est dedans.
import base64, os, re
ici = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
code = re.search(r"const t = '([^']+)'", open(os.path.join(ici, 'js', 'jeu.js'), encoding='utf-8').read())[1]
with open(os.path.join(ici, 'jeu-en-clair.js'), 'w', encoding='utf-8') as f:
    f.write(base64.b64decode(code).decode('utf-8'))
print("C'est écrit dans jeu-en-clair.js. Tu ne pourras pas dire que tu ne savais pas.")
