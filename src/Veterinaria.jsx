import React, { useState } from "react";
import CaninoInfo from "./CaninoInfo";

export default function Veterinaria() {
  // Estado inicial con la lista de caninos
  const [caninos, setCaninos] = useState([
    {
      id: 1,
      nombre: "Firulais",
      edad: 3 + " Años Humanos",
      sexo: "Macho",
      raza: "Pastor Alemán",
      tamaño: "Grande",
    },
    {
      id: 2,
      nombre: "Maya",
      edad: 4 + " Años Humanos",
      sexo: "Hembra",
      raza: "Pug",
      tamaño: "Chico",
    },
    {
      id: 3,
      nombre: "Pipo",
      edad: 5 + " Años Humanos",
      sexo: "Macho",
      raza: "Pastor",
      tamaño: "Mediano",
    },
    {
      id: 4,
      nombre: "Pacha",
      edad: 4 + " Años Humanos",
      sexo: "Hembra",
      raza: "Pastor",
      tamaño: "Chico",
    },
    {
      id: 5,
      nombre: "Tara",
      edad: 8 + " Años Humanos",
      sexo: "Hembra",
      raza: "Pitbull",
      tamaño: "Grande",
    },
  ]);

  return (
    <div>
      <h2>Clientes caninos de Veterinaria</h2>
      <ul>
        {caninos.map((c) => (
          <li key={c.id}>
            <CaninoInfo canino={c} />
          </li>
        ))}
      </ul>
    </div>
  );
}