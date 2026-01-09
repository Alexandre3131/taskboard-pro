## Séquence 2 — BehaviorSubject et Observable

Le behaviorSubject agit comme source qui garde toujours la dernière valeur en mémoire pour la diffuser. 
Le composant sert de receptacle en exposant l'observable (norme -> nommé avec $), et c'est le template qui fait l'affichage grâce au pipe | async (site continue a fonctionner pendant la requete). 
On utilise subscribe dans le template pour afficher la donnée, ce qui permet à l'interface de rester synchronisée avec le service.

## Séquence 3 — Lazy Loading & Composants dynamiques

Pour optimiser le démarrage, on utilise le lazy loading qui ne charge que le code nécessaire à l'écran actuel, le reste n'arrive que quand on clique. Pour mieux organiser, on range tout dans des dossiers features/ par métier comme features/tasks ou features/about. 
On peut créer un composant dynamique qui n'existe pas dans le html de base mais qui apparaît via le code comme une popup. 
Pour ça, on met ViewContainerRef dans la page et on utilise la commande createComponent() pour injecter le composant dedans quand on veut.