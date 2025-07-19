
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";
import {
  Block,
  BlockDes,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  Icon,
  PreviewCard,
  ReactDataTable,
} from "../../../components/Component";
import { AbonnementsColumns } from "../../../pages/components/table/TableData";
import { getAbonnements, getAbonnementsByEtdId } from "../../Slices/abonnementSlice";

export default function EtdListeAbonnement() {

    const { loading,dbAbonnements,error } = useSelector(st => st.abonnement);
    const { etudiantInfo } = useSelector((state) => state.etudiant);
    const dispatch = useDispatch();

    useEffect(()=>{
      dispatch(getAbonnementsByEtdId(etudiantInfo?.id));
      // console.log(dbUsers);
      
    }, [dispatch])
  
    return (
        <React.Fragment>
           <Head title="Abonnement" />
            <Content>
              <Block size="lg">
                <BlockHead>
                  <BlockHeadContent>
                    <BlockTitle page tag="h3">
                      Liste des Abonnements
                    </BlockTitle>
                    {/* <BlockDes className="text-soft">
                      <p>Welcome to TawjihBa3dLbac Dashboard Template</p>
                    </BlockDes> */}
                  </BlockHeadContent>
                </BlockHead>
                {
                  error ? (
                    <UncontrolledAlert className="alert-icon" color="danger" fade={false}>
                      <Icon name="cross-circle" />
                      <strong>{error}</strong>!
                      {/* <strong>Update failed</strong>! There is some technical issues. */}
                    </UncontrolledAlert>
                  ) :""
                }
            {
                loading ? (
                    <Spinner type="grow" color="dark" />
                ) : (
                        <PreviewCard>
                          <ReactDataTable data={dbAbonnements} columns={AbonnementsColumns} expandableRows pagination actions />
                        </PreviewCard>
                    )
              }
              </Block>
          </Content>
        </React.Fragment>
    )
}