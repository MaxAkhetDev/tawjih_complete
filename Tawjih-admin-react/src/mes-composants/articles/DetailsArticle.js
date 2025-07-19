import { Card, Spinner, UncontrolledAlert } from "reactstrap";
import { BackTo, Block, Col, Icon, Row } from "../../components/Component";
import Head from "../../layout/head/Head";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getArticle } from "../Slices/articleSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";




const DetailsArticle = () => {
    let {id}=useParams();
    const { loading,articleInfo,error } = useSelector(st => st.article);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(getArticle(id));
    // x = x.filter(y=>y !== 'null')
        // contenu.innerHTML = articleInfo.contenu;
        // console.log(test1);
        // console.log(articleInfo.contenu);
        // console.log(articleInfo);
    }, [dispatch])

    const [data,setData] = useState([]);

    useEffect(()=>{
        contenu.innerHTML = articleInfo.contenu;
        
            console.log(articleInfo);
            // // let x = eval(articleInfo.documents)
            // // let z = articleInfo.documents;
            // // let x = JSON.parse(z)
            // setData([articleInfo.documents])
            // // console.log(x);
            // console.log(data);
            
        
        // console.log(test1);
        // console.log(articleInfo.contenu);
    

    },[articleInfo])

    // useEffect(()=>{
    //     // contenu.innerHTML = articleInfo.contenu;
        
    //         console.log(articleInfo);
    //         // let x = eval(articleInfo.documents)
    //         // let z = articleInfo.documents;
    //         // let x = JSON.parse(z)
    //         setData([articleInfo.documents])
    //         // console.log(x);
    //         // console.log(data);
            
        
    //     // console.log(test1);
    //     // console.log(articleInfo.contenu);
    

    // },[articleInfo])
    
    

    // useEffect(()=>{
    //     if(!loading && articleInfo){
    //         console.log(articleInfo.documents)
            
    //         const x = articleInfo.documents;
    //         setData(x);
    //         console.log(x);
            
    //     }
    // },[loading, articleInfo])
    
    // let x = JSON.parse(articleInfo.documents);
    // x = x.filter(y=>y !== 'null')
    // let contenu = articleInfo.contenu
    // var x = JSON.parse(articleInfo.documents);
    let extension1='jpg';
    let extension2='png';
    let extension3='svg';
    let extension4='jepg';

    return (
        <React.Fragment>
            <Head title="Article"></Head>
            <BackTo link="/articles" icon="arrow-left">
                Liste des Articles
            </BackTo>
            <Block>
                <Card className="">
                    <div className="card-inner">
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
                        <Row className="g-gs flex-lg-row-reverse pt-5">
                            <h3>Détails du Article de {articleInfo.titre}</h3>

                            <Col lg={5}>
                            <div className="video">
                                <img className="w-100" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${articleInfo.date_publication}/image_principale/${articleInfo.image_principale}`} alt="" />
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
                                {/* <h3>Détails du Article de {articleInfo.titre}</h3> */}
                                <div id="contenu" ></div>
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
                            <Col lg={5}>
                            <div className="">
                               {/* <PreviewCard> */}
                               {
                               articleInfo.documents?(

                               articleInfo.documents.filter(e=>e!=='null').map(y=>(
                                    <>
                                    {   
                                    y.endsWith(extension1) || y.endsWith(extension2) || y.endsWith(extension3) || y.endsWith(extension4)?(
                                        // <div className="ratio ratio-16x9 m-6 " >

                                        <img className="m-1" width="350" height="350" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${articleInfo.date_publication}/documents/${y}`} alt={articleInfo.titre} />
                                        
                                        // </div>
                                    

                                    ):(
                                        <>
                                        <div className="ratio ratio-16x9 m-6 " >

                                            {/* <img className="m-1" width="250" height="250" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${articleInfo.date_publication}/documents/${y}`} alt={articleInfo.titre} /> */}

                                            <iframe
                                                // frameborder="4"
                                                className=""
                                                src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${articleInfo.date_publication}/documents/${y}`}
                                                // allowFullScreen
                                            ></iframe>
                                        
                                        </div>
                                        <br/><br/>
                                        </>
                                    )
                                    }
                                    </>
                                ))
                            ):""
                                } 
                                {/* </PreviewCard> */}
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

export default DetailsArticle;