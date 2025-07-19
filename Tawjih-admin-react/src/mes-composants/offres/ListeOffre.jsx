import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Head from "../../layout/head/Head";
import Content from "../../layout/content/Content";
import { Button, Card, CardBody, CardHeader, CardImg, CardText, CardTitle, Col, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";
import {
  Block,
  BlockDes,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  Icon,
  PreviewCard,
  ReactDataTable,
} from "../../components/Component";
import { deleteOffre, getOffres } from "../Slices/offreSlice";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import EditOffre from "./EditOffre";

export default function ListeOffre() {

    const { loading,dbOffres,error } = useSelector(st => st.offre);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    let color = ["primary","secondary","dark","gray","success","danger","warning","info","indigo","purple","pink","orange","teal","blue","azure"]


    // const [state,setState]=useState(-1);
    // const funcColor=()=>{
    //   if(state==color.length){
    //     setState(-1)
    //   }
      // setState(state+1)
    //   return state
    // }
    // const [colorIndex, setColorIndex] = useState(0);
    // const getNextColor = useCallback(() => {
    //   const nextIndex = colorIndex === colorPalette.length - 1 ? 0 : colorIndex + 1;
    //   setColorIndex(nextIndex);
    //   return colorPalette[nextIndex];
    // }, [colorIndex]);


    useEffect(()=>{
      dispatch(getOffres());
      console.log(dbOffres);
      
    }, [dispatch])
  
    const deleteHandler = (id) => {
      Swal.fire({
          title: "Etes-vous sûr?",
          text: "Vous ne pourrez pas revenir en arrière!",
          icon: "warning",
          showCancelButton: true,
          cancelButtonText: "Annuler",
          confirmButtonText: "Oui, supprimez-le!",
      }).then((result) => {
          if (result.isConfirmed) {
              Swal.fire("Supprimé!", "Votre utilisateur a été supprimé.", "success");
              dispatch(deleteOffre(id))
          }
      });
    };
    return (
        <React.Fragment>
           <Head title="Offre" />
            <Content>
              <Block size="lg">
                <BlockHead>
                  <BlockHeadContent>
                    <BlockTitle page tag="h3">
                      Liste des Offres
                    </BlockTitle>
                    {/* <BlockDes className="text-soft">
                      <p>Welcome to TawjihBa3dLbac Dashboard Template</p>
                    </BlockDes> */}
                  </BlockHeadContent>
                </BlockHead>
                {/* <div className="d-flex justify-content-around bg-lighter" > */}
                <PreviewCard>
                    <Row className="g-gs">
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
                dbOffres.map((el,i) => 
                  <Col xxl={3} lg={4} sm={6} key={i} >
                      <Card className="p-2" inverse color={color[i]} >
                          <CardHeader>{el.titre}</CardHeader>                                
                          <CardBody className="card-inner text-center">
                              <CardTitle tag="h5">{el.titre}</CardTitle>
                              <CardText>
                                  {/* Prix : {el.prix} */}
                                  <div className="product-price text-light h5">
                                      {/* <small className="text-muted del fs-13px">{el.prix}DH old</small> */}
                                      {el.prix}DH
                                  </div>
                              </CardText>
                              <div className="d-flex justify-content-around">
                                  <Link  className="btn btn-info" to={"details_offre/"+el.id} >
                                      <Icon name="eye" />
                                  </Link>
                                  <EditOffre offre={el} />
                                  <Button color="danger" onClick={()=>deleteHandler(el.id)} >
                                      <Icon name="trash" />
                                  </Button>
                              </div>
                          </CardBody>
                      </Card>
                  </Col>
                    
                )
              )
            }
            </Row>
            </PreviewCard>
            {/* </div> */}
              </Block>
          </Content>
        </React.Fragment>
    )
}