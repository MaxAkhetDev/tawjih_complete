import React, { useEffect, useState } from "react";
import { Card } from "reactstrap";
import AssignerConseillerModal from "./AssignerConseillerModal";
import Axios from "../axios";
import { ReactDataTable, PreviewCard } from "../../components/Component";
import { EtudiantsColumns } from "../../pages/components/table/TableData";

export default function ReassignerEtudiants() {
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEtudiantId, setSelectedEtudiantId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchEtudiants = () => {
    setLoading(true);
    Axios.get("/api/etudiants")
      .then(res => {
        setEtudiants(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchEtudiants();
  }, []);

  const openAssignModal = (etudiantId) => {
    setSelectedEtudiantId(etudiantId);
    setModalOpen(true);
  };
  const closeAssignModal = () => {
    setModalOpen(false);
    setSelectedEtudiantId(null);
    fetchEtudiants();
  };

  return (
    <Card body>
      <h4>Réassigner un étudiant à un autre conseiller</h4>
      <PreviewCard>
        <ReactDataTable
          data={etudiants}
          columns={EtudiantsColumns(openAssignModal)}
          expandableRows
          pagination
          actions
        />
      </PreviewCard>
      <AssignerConseillerModal
        isOpen={modalOpen}
        toggle={closeAssignModal}
        etudiantId={selectedEtudiantId}
        onAssigned={closeAssignModal}
      />
    </Card>
  );
}
