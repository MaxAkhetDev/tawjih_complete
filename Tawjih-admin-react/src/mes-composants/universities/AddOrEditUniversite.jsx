import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Content from "../../layout/content/Content";
import Head from "../../layout/head/Head";
import UniversiteForm from "./UniversiteForm";
import {
  Block,
  BlockDes,
  PreviewCard,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  BackTo,
  Icon,
} from "../../components/Component";
import { getUniversites } from "../Slices/universiteSlice";

const AddOrEditUniversite = () => {
  const { id } = useParams(); // from /universites/edit/:id
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { dbUniversites } = useSelector((state) => state.universite);

  useEffect(() => {
    if (id) {
      dispatch(getUniversites());
    }
  }, [dispatch]);

  const universiteToEdit = id
    ? dbUniversites.find((item) => String(item.id) === String(id))
    : null;

  return (
    <React.Fragment>
      <Head title={id ? "Modifier Université" : "Ajouter Université"} />
      <Content page="component">
        <BlockHead size="lg" wide="sm">
          <BlockHeadContent>
            <BackTo link="/universites" icon="arrow-left">
              Liste des Universités
            </BackTo>
            <BlockTitle tag="h2" className="fw-normal">
              {id ? "Modifier une Université" : "Ajouter une Université"}
            </BlockTitle>
            <BlockDes />
          </BlockHeadContent>
        </BlockHead>

        <Block size="lg">
          <PreviewCard>
            <UniversiteForm
              mode={id ? "edit" : "add"}
              initialData={universiteToEdit}
              onSuccess={() => navigate("/universites")}
            />
          </PreviewCard>
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default AddOrEditUniversite;
