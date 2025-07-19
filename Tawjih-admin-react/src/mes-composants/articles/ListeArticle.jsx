import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Head from "../../layout/head/Head";
import Content from "../../layout/content/Content";
import { Button, Card, CardBody, CardImg, CardText, CardTitle, Col, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";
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
import { deleteArticle, getArticles } from "../Slices/articleSlice";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import EditArticle from "./EditArticle";

export default function ListeArticle() {

    const { loading,dbArticles,error } = useSelector(st => st.article);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(()=>{
      dispatch(getArticles());
      console.log(dbArticles);
      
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
              dispatch(deleteArticle(id))
          }
      });
    };
    return (
        <React.Fragment>
           <Head title="Article" />
            <Content>
              <Block size="lg">
                <BlockHead>
                  <BlockHeadContent>
                    <BlockTitle page tag="h3">
                      Liste des Articles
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
                  <strong>{error}</strong> !
                  {/* <strong>Update failed</strong>! There is some technical issues. */}
                </UncontrolledAlert>
              ) :""
            }
            {
              loading ? (
                <Spinner type="grow" color="dark" />
              ) : (
                dbArticles.map((el,i) => 
                  
                        <Col xxl={3} lg={4} sm={6} key={i} className="">
                            <Card className="p-2" >
                                <CardImg top src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${el.date_publication}/image_principale/${el.image_principale}`} alt={el.titre} />
                                <CardBody className="card-inner">
                                    <CardTitle tag="h5">{el.titre}</CardTitle>
                                    <CardText>
                                    Date de Publication : {new Date(el.created_at).toLocaleDateString()+" "+new Date(el.created_at).toLocaleTimeString()}
                                    </CardText>
                                    <div className="d-flex justify-content-around">
                                      <Link  className="btn btn-info" to={"details_article/"+el.id} ><Icon name="eye" /></Link>{/* "demo9/details_article/"+el.id */}
                                      <EditArticle article={el} />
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