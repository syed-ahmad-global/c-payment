import React from 'react';
import "./aboutArea.css"
import graphicsImg from "../../assets/images/elements/Graphics.png"

const AboutArea = () => {
    return (
        <div className="about-area bg-color-white pt--100 pb--100 pt_sm--50 pb_sm--50">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="about-title-wrapper">
                            <h2 className="title">About <span>c-payment</span></h2>
                        </div>
                    </div>
                </div>
                <div className="row align-items-center">
                    <div className="col-lg-8">
                        <div className="about-content-wrapper">
                            <p className="dec">
                                Lorem ipsum dolor sit amet consectetur. Gravida odio vitae vel feugiat mi. Sit non
                                ornare convallis elit vitae. Nec enim condimentum eu ultrices pharetra. Dui nulla
                                molestie diam purus. At est viverra vel sit diam egestas dolor et tellus. Fermentum
                                senectus feugiat velit urna. Ornare venenatis amet a a purus pharetra pretium
                                fringilla.
                                Sed praesent lectus ornare in. Nibh tellus placerat non cursus donec facilisi a
                                metus.
                            </p>
                            <p className="dec">
                                Velit ultricies amet cursus aliquam libero curabitur senectus pellentesque in. Quam
                                et
                                cras ac habitant id. Semper arcu commodo tempor pellentesque ridiculus scelerisque.
                                Nibh
                                consectetur pharetra et nibh vel. Nunc sollicitudin pellentesque enim consequat
                                ligula
                                euismod. Turpis neque curabitur quisque mauris molestie mauris tincidunt odio duis.
                                Aenean mi magna eu enim molestie sit arcu pharetra viverra. Tincidunt quisque non
                                interdum tellus eget sodales nascetur.
                                Viverra sit lorem pellentesque a felis in ullamcorper eget. Urna sed lacus lacinia
                                nulla
                                enim sodales velit. Commodo at facilisis sed molestie odio dolor. Scelerisque
                                pellentesque accumsan sed facilisis integer luctus. Pharetra et quis dictum
                                fringilla a
                                sollicitudin eu duis volutpat. Ipsum semper porta ullamcorper posuere platea nulla
                                vitae
                                turpis quis. Diam euismod magnis lectus tempus commodo vulputate egestas orci at.
                                Diam
                                ac mi tortor id commodo a amet magna bibendum. Euismod morbi dolor nulla a ac.
                                Pretium
                                et sem volutpat arcu et duis interdum ac aliquet.
                            </p>
                            <p className="dec">
                                In eget scelerisque eget tempor eget vulputate pharetra. Sapien velit aliquam ut
                                donec
                                et eu sapien. Diam suspendisse aliquet diam ridiculus. In turpis faucibus
                                scelerisque
                                nibh duis. Elementum iaculis ullamcorper scelerisque id leo pharetra. Quam semper
                                sit
                                dictum enim lorem. Vestibulum et augue ultrices suspendisse consectetur. Gravida sit
                                tincidunt pellentesque quis pellentesque et suspendisse mattis eget. Eget donec
                                egestas
                                ut fermentum. Id lectus donec aliquet scelerisque. Vitae sed vitae bibendum rutrum
                                semper. Tempus enim egestas sodales dictumst facilisis suscipit auctor tincidunt.
                                Pharetra et tempus aliquet dictum maecenas. Viverra nisi rutrum integer amet dui
                                elit
                            </p>
                            <p className="dec">
                                Mi nec consequat neque facilisis. Elit nibh aenean fermentum eu a vitae quis
                                pulvinar.
                                Suspendisse ultrices amet varius nisl molestie. Aenean scelerisque morbi et
                                ultricies
                                scelerisque maecenas viverra tortor pellentesque. Vulputate mauris suscipit sit nibh
                                et
                                a purus aliquet. Vestibulum facilisi sit nullam integer aliquet sit tristique
                                venenatis.
                                Vestibulum diam vel ultrices nunc amet nam tincidunt tempor dui.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <img src={graphicsImg} className="img-fluid" alt="graphics illutration" draggable="false"/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutArea;