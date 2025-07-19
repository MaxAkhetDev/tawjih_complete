// src/mes-composants/universities/table/TableColumns.js

import React from "react";
import { Button } from "reactstrap";
import { Icon } from "../../../components/Component";
import { Link } from "react-router-dom";

export const UniversiteColumns = [
  {
    name: "Nom (Fr)",
    selector: (row) => row.nom_fr,
    sortable: true,
  },
  {
    name: "Nom (Ar)",
    selector: (row) => row.nom_ar,
    sortable: true,
  },
  {
    name: "Téléphone",
    selector: (row) => row.tel,
    sortable: true,
  },
  {
    name: "Statut",
    selector: (row) => row.status,
    cell: (row) => (
      <span className={`badge badge-sm ${row.status === "public" ? "badge-success" : "badge-warning"}`}>
        {row.status}
      </span>
    ),
  },
  {
    name: "Actions",
    cell: (row) => (
      <Link to={`/universites/modifier/${row.id}`}>
        <Button size="sm" color="light">
          <Icon name="edit" />
        </Button>
      </Link>
    ),
    ignoreRowClick: true,
    allowOverflow: true,
    button: true,
  },
];
