## Séquence 2 — BehaviorSubject et Observable

Le behaviorSubject agit comme source qui garde toujours la dernière valeur en mémoire pour la diffuser. 
Le composant sert de receptacle en exposant l'observable (norme -> nommé avec $), et c'est le template qui fait l'affichage grâce au pipe | async (site continue a fonctionner pendant la requete). 
On utilise subscribe dans le template pour afficher la donnée, ce qui permet à l'interface de rester synchronisée avec le service.

## Séquence 3 — Lazy Loading & Composants dynamiques

Pour optimiser le démarrage, on utilise le lazy loading qui ne charge que le code nécessaire à l'écran actuel, le reste n'arrive que quand on clique. Pour mieux organiser, on range tout dans des dossiers features/ par métier comme features/tasks ou features/about. 
On peut créer un composant dynamique qui n'existe pas dans le html de base mais qui apparaît via le code comme une popup. 
Pour ça, on met ViewContainerRef dans la page et on utilise la commande createComponent() pour injecter le composant dedans quand on veut.

## Séquence 4 — Tests Unitaires Angular

        ### 📚 Ce que j'ai appris

        #### 1. Pourquoi tester ?
        - Les tests permettent de maintenir une application tout en permettant lévolutivité de celle ci
        - Sans tests, le risque est bugs qui passent inaperçu lors d'un changement de version ou d'ajout/suppression de fonctionnalitées
        - Exemple concret : 

        #### 2. Outils utilisés
        - **Jasmine** : framework permet d'écrire des tests de façon générale
        - **Karma** : permets d'éxecuter les tests dans un navigateur (difficulté a mettre en place avec firefox)
        - **TestBed** : environnement recup le dom et tester le html avec les input output etc
        #### 3. Concepts clés maîtrisés
        - **AAA Pattern** : Arrange, Act, Assert
        - **Mocks** : Simulation de processecus pour tester les differents comportements sans conséquences reelles
        - **Spies** : pour vérifier comment une méthode a été appellé
        - **Fixture & detectChanges()** : permet de contenir le composant et mettre a jour les donnees en chargant le dom

        #### 4. Types de tests pratiqués
        - ✅ Test d'une classe simple (sans Angular)
        - ✅ Test d'un service
        - ✅ Test d'un composant avec TestBed
        - ✅ Test des @Input
        - ✅ Test des @Output
        - ✅ Test du DOM

        #### 5. Erreurs courantes rencontrées
        - Oublier `detectChanges()` : information non mise a jour donc le test passe pas
        - `No provider for...` : un service n'est pas importé dans le test
        - Tests qui dépendent les uns des autres : on a pas eu ce cas

        #### 6. Commandes importantes
        ```bash
        ng test                    # Lancer les tests
        ng test --code-coverage    # Avec rapport de couverture
        Je suis sur linux et j'ai firefox via snap donc j'ai du un peu bidouillé j'utilise npm test
        ```

        #### 7. Code Coverage atteint
        - Objectif : 70-80%
        - Mon résultat : **66%** sur TaskBoard Pro

        #### 8. Difficultés rencontrées et solutions
        | Difficulté | Solution trouvée |
        |------------|------------------|
        | Aucun      |                  |

        #### 9. Points à approfondir
        - [ ] Tests d'intégration
        - [ ] Tests E2E avec Cypress
        - [ ] Mocking avancé pour HttpClient
        - [ ] Tests de services asynchrones

        ### 🎯 Projet : Tests TaskBoard Pro

        #### Tests implémentés
        - ✅ TaskService
        - ✅ `addTask()`
        - ✅ `deleteTask()`
        - ✅ `getTasks()`
        - ✅ TaskHighlight Component
        - ✅ Affichage du titre
        - ✅ @Input title
        - ✅ Rendu dans le DOM

        #### Résultats
        - **Tests réussis** : 22 / 22
        - **Code coverage** : 66%
        - **Temps d'exécution** : 0.141 secondes

        ### 💡 Réflexion personnelle
        je connaissais dèjà la plupart des choses énoncés dans la séquence 

        ### 📚 Ressources consultées
        - [Angular Testing Guide](https://angular.io/guide/testing)
        - [Jasmine Documentation](https://jasmine.github.io/)
        - [Notes de cours - Séquence 4]