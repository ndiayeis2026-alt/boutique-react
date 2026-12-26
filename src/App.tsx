import { useState } from "react";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter(
    (produit) =>
      (categorie === "toutes" || produit.categorie === categorie) &&
      produit.nom.toLowerCase().includes(texte)
  );

  return (
    <>
      <header className="entete">
        <h1>Mini-boutique</h1>
        <p>Panier : {nombreArticles(panier)} article(s)</p>
      </header>

      <main className="page">
        <section>
          <div className="filtres">
            <input
              type="search"
              placeholder="Rechercher un produit"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
            <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>

          {produitsAffiches.length === 0 && <p>Aucun produit ne correspond à votre recherche.</p>}

          <div className="grille">
            {produitsAffiches.map((produit) => (
              <CarteProduit key={produit.id} produit={produit} onAjouter={ajouter} />
            ))}
          </div>
        </section>

        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;