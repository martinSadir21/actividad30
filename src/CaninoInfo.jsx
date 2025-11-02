import React from "react";

export default function CaninoInfo({ canino }) {
  return (
    <div>
      <strong>{canino.nombre}</strong> — {canino.raza}, {canino.edad}
      <br />
      Sexo: {canino.sexo} | Tamaño: {canino.tamaño}
    </div>
  );
}