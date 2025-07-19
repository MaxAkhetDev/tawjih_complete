import { Card, Spinner } from "reactstrap";
import { Block, Col, Icon, Row } from "../../components/Component";
import Head from "../../layout/head/Head";
import React, { useEffect } from "react";
import { useParams } from "react-router";
import { getOffre } from "../Slices/offreSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";




const DetailsOffre = () => {
    let {id}=useParams();
    const { loading,offreInfo,error } = useSelector(st => st.offre);
    const dispatch = useDispatch();

    useEffect(()=>{
        description.innerHTML = offreInfo.description;
        avantage.innerHTML = offreInfo.avantage;

        // console.log(test1);
        // console.log(articleInfo.contenu);
    },[offreInfo])
    useEffect(()=>{
        dispatch(getOffre(id));
        // console.log(offreInfo);
        
    }, [dispatch])
    // let contenu = offreInfo.contenu


    return (
        <React.Fragment>
            <Head title="Détails du Article"></Head>

            <Block>
                <Card className="">
                    <div className="card-inner">
                        {
                            loading ? (
                                <Spinner type="grow" color="dark" />
                            ) : ( 
                        <Row className="g-gs flex-lg-row-reverse pt-5">
                            <h3>Détails du l'Offre de {offreInfo.titre}</h3>

                            <Col lg={5}>
                            <div className="video">
                                {/* <img className="w-100" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${offreInfo.titre}/${offreInfo.image_principale}`} alt="" /> */}
                                {/* <ModalVideo
                                channel="youtube"
                                autoplay
                                isOpen={videoOpen}
                                videoId="SSo_EIwHSd4"
                                onClose={() => setVideoOpen(false)}
                                /> */}
                                {/* <a
                                className="video-play popup-video"
                                href="#video"
                                onClick={(ev) => {
                                    ev.preventDefault();
                                    setVideoOpen(true);
                                }}
                                >
                                <Icon name="play"></Icon>
                                <span>Watch Video</span>
                                </a> */}
                            </div>
                            </Col>
                            <Col lg={7}>
                           
                            
                                        
                           
                            <div className="product-details entry me-xxl-3">
                                {/* <h3>Détails du Article de {offreInfo.titre}</h3> */}
                                <p id="description"></p>
                                <ul className="list list-sm list-checked" id="avantage" >
      
                                </ul>
                                {/* <p>
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
                                laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto
                                beatae vitae dicta sunt explicabo. Neque porro quisquam est, qui dolorem consectetur, adipisci
                                velit.Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                                </p>
                                <ul className="list list-sm list-checked">
                                <li>Meets and/or exceeds performance standards.</li>
                                <li>Liumbar support.</li>
                                <li>Made of bonded teather and poiyurethane.</li>
                                <li>Metal frame.</li>
                                <li>Anatomically shaped cork-latex</li>
                                <li>As attractively priced as you look attractive in one</li>
                                </ul>
                                <p>
                                Unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,
                                eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae.
                                </p>
                                <h3>The best seats in the house</h3>
                                <p>
                                I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was
                                born and I will give you a complete account of the system, and expound the actual teachings.
                                Unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,
                                eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae.
                                </p> */}
                            </div>
                            </Col>
                        </Row>
                           )
                        }
                    </div>
                </Card>
            </Block>
        </React.Fragment>
    );
};   

export default DetailsOffre;