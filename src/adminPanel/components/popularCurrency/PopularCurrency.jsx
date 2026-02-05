import React from 'react';
import "./popularCurrency.css"
import bitcoinIcons from "../../../assets/images/icons/bitcoin.svg"
import USAFlagIcon from "../../../assets/images/icons/usa.svg"
import creditCard from "../../../assets/images/icons/credit_card.svg"

const PopularCurrency = () => {
    return (
        <div className="col-xl-8">
            <div className="card bg-transparent shadow-none">
                <div
                    className="d-flex flex-wrap align-items-center justify-content-between mb-4">
                    <h4 className="fs-24 fw-bold mb-0">Popular Currencies Pairs</h4>
                    <button className="btn fs-16 fw-medium text-primary px-0">
                        Last Update:25s
                    </button>
                </div>
                <div className="card px-4">
                    <div className="card-body pb-2">
                        <div className="table-responsive table-card mb-1">
                            <table
                                className="table table-borderless table-centered align-middle table-nowrap mb-0">
                                <thead className="table-light bg-white">
                                <tr>
                                    <th scope="col">Currency</th>
                                    <th scope="col">Rate</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Currency</th>
                                    <th scope="col">Rate</th>
                                    <th scope="col">Status</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}></div>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 me-2">
                                                <img src={bitcoinIcons}
                                                     alt="bitcoin"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                <img src={USAFlagIcon}
                                                     alt="Usa Flag Icon"
                                                     draggable="false"
                                                     className="avatar-xxs rounded-circle material-shadow"
                                                     style={{marginLeft: '-13px'}}/>
                                            </div>
                                            <div className="flex-grow-1"><span
                                                className="fw-bold">BTC</span> USD
                                            </div>
                                        </div>
                                    </td>
                                    <td>5,6789.2$</td>
                                    <td>
                                        <div className="bg-success"
                                             style={{width: '8px', height: '8px'}}>
                                        </div>
                                    </td>
                                </tr>
                                {/*end tr -->*/}
                                </tbody>
                            </table>
                            {/*end table -->*/}
                        </div>
                    </div>
                </div>
                {/*.card-->*/}
            </div>
        </div>
    );
};

export default PopularCurrency;