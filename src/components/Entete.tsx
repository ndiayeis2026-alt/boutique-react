type EnteteProps = {
  nombre: number;
};

export function Entete({ nombre }: EnteteProps) {
  return (
    <header className="entete">
      <h1>Mini-boutique</h1>
      <p>Panier : {nombre} article(s)</p>
    </header>
  );
}