import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Head from "../../layout/head/Head";
import Content from "../../layout/content/Content";
import { Card, Spinner, UncontrolledAlert } from "reactstrap";
import {
  Block,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  PreviewCard,
  ReactDataTable,
  Icon,
} from "../../components/Component";
import { getUniversites } from "../Slices/universiteSlice";
import { UniversiteColumns } from "./table/TableColumns";

export default function ListeUniversites() {
  const { loading, dbUniversites, error } = useSelector((st) => st.universite);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUniversites());
  }, [dispatch]);

  return (
    <React.Fragment>
      <Head title="Université" />
      <Content>
        <Block size="lg">
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle page tag="h3">
                Liste des Universités
              </BlockTitle>
            </BlockHeadContent>
          </BlockHead>

          {error && (
            <UncontrolledAlert className="alert-icon" color="danger" fade={false}>
              <Icon name="cross-circle" />
              <strong>{error}</strong>
            </UncontrolledAlert>
          )}

          {loading ? (
            <Spinner type="grow" color="dark" />
          ) : (
            <PreviewCard>
              <ReactDataTable
                data={dbUniversites}
                columns={UniversiteColumns}
                expandableRows
                pagination
                actions
              />
            </PreviewCard>
          )}
        </Block>
      </Content>
    </React.Fragment>
  );
}
