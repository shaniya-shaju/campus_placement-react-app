import React from 'react'

const AddStudent = () => {
  return (
    <div>
        <div className="container mt-4">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-10 col-lg-8 col-xl-8 col-xxl-8 mx-auto">

                        <div className="card shadow">
                            <div className="bg-primary text-white text-center p-3 rounded-top">
                            <h3 className="mb-0">Campus Placement Registration</h3>
                            </div>

                            <div className="card-body border-0">

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <label className="form-label">Registration Number</label>
                                        <input type="text" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Aadhar Number</label>
                                        <input type="text" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Phone Number</label>
                                        <input type="tel" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Branch / Department</label>
                                        <input type="text" className="form-control" />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label">SSLC Mark (%)</label>
                                        <input type="number" className="form-control" />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label">Plus Two Mark (%)</label>
                                        <input type="number" className="form-control" />
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label">UG Mark (%)</label>
                                        <input type="number" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">UG Degree Name</label>
                                        <input type="text" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">PG Degree Name (Optional)</label>
                                        <input type="text" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">PG Mark (%) (Optional)</label>
                                        <input type="number" className="form-control" />
                                    </div>

                                    <div className="col-12 text-center mt-3">
                                        <button className="btn btn-success px-5">
                                            Submit
                                        </button>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                    </div>
                </div>
    </div>
  )
}

export default AddStudent