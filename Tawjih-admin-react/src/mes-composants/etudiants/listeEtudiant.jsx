import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Head from "../../layout/head/Head";
import Content from "../../layout/content/Content";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";
import {
  Block,
  BlockDes,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  PreviewCard,
  ReactDataTable,
} from "../../components/Component";
import { EtudiantsColumns } from "../../pages/components/table/TableData";
import AssignerConseillerModal from "./AssignerConseillerModal";
import { getEtudiants } from "../Slices/etudiantSlice";

export default function ListeEtudiant() {
  const { loading, dbEtudiants, error } = useSelector(st => st.etudiant);
  const dispatch = useDispatch();
  const [assignModalOpen, setAssignModalOpen] = React.useState(false);
  const [selectedEtudiantId, setSelectedEtudiantId] = React.useState(null);

  useEffect(() => {
    dispatch(getEtudiants());
  }, [dispatch]);

  const openAssignModal = (etudiantId) => {
    setSelectedEtudiantId(etudiantId);
    setAssignModalOpen(true);
  };
  const closeAssignModal = () => {
    setAssignModalOpen(false);
    setSelectedEtudiantId(null);
    dispatch(getEtudiants()); // Refresh list after assignment
  };

  return (
    <React.Fragment>
      <Head title="Crypto Dashboard" />
      <Content>
        <Block size="lg">
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle page tag="h3">
                Liste des étudiants
              </BlockTitle>
            </BlockHeadContent>
          </BlockHead>
          {loading ? (
            <Spinner type="grow" color="dark" />
          ) : (
            <PreviewCard>
              <ReactDataTable
                data={dbEtudiants}
                columns={EtudiantsColumns(openAssignModal)}
                expandableRows
                pagination
                actions
              />
            </PreviewCard>
          )}
        </Block>
      </Content>
      <AssignerConseillerModal
        isOpen={assignModalOpen}
        toggle={closeAssignModal}
        etudiantId={selectedEtudiantId}
        onAssigned={closeAssignModal}
      />
    </React.Fragment>
  );
}