import React from 'react'

const SearchStudent = () => {
  return (
    <div>

<div className="container mt-5">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-8 col-lg-6 col-xl-6 col-xxl-6 mx-auto">

            <div className="card shadow">
              <div className="card-header bg-primary text-white text-center">
                <h3>Search Registration</h3>
              </div>

              <div className="card-body">

                <div className="mb-3">
                  <label className="form-label">
                    Registration Number
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Registration Number"
                  />
                </div>

                <div className="text-center">
                  <button className="btn btn-primary px-5">
                    Search
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchStudent