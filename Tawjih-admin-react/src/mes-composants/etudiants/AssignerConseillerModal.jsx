import React, { useState, useEffect } from "react";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, FormGroup, Label, Input } from "reactstrap";
import Axios from "../axios";

export default function AssignerConseillerModal({ isOpen, toggle, etudiantId, onAssigned }) {
  const [conseillers, setConseillers] = useState([]);
  const [selectedConseiller, setSelectedConseiller] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      Axios.get("/api/conseillers")
        .then(res => {
          // Handle both wrapped and direct array
          const arr = Array.isArray(res.data.conseillers)
            ? res.data.conseillers
            : Array.isArray(res.data)
              ? res.data
              : [];
          setConseillers(arr);
          setLoading(false);
        })
        .catch(() => {
          setError("Erreur lors du chargement des conseillers.");
          setLoading(false);
        });
    }
  }, [isOpen]);

  const handleAssign = () => {
    if (!selectedConseiller) return;
    setLoading(true);
    Axios.post(`/api/etudiants/${etudiantId}/assign-conseiller`, { conseiller_id: selectedConseiller })
      .then(() => {
        setLoading(false);
        onAssigned && onAssigned();
        toggle();
      })
      .catch(() => {
        setError("Erreur lors de l'attribution.");
        setLoading(false);
      });
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>Assigner à un conseiller (employé ou secrétaire)</ModalHeader>
      <ModalBody>
        {error && <div className="text-danger mb-2">{error}</div>}
        <FormGroup>
          <Label for="conseillerSelect">Conseiller</Label>
          <Input
            type="select"
            id="conseillerSelect"
            value={selectedConseiller}
            onChange={e => setSelectedConseiller(e.target.value)}
            disabled={loading}
          >
            <option value="">Sélectionner un conseiller</option>
            {conseillers.map(c => (
              <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>
            ))}
          </Input>
        </FormGroup>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" onClick={toggle} disabled={loading}>Annuler</Button>
        <Button color="primary" onClick={handleAssign} disabled={loading || !selectedConseiller}>
          {loading ? "Attribution..." : "Assigner"}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
