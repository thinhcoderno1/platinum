export default function Component() {
  return (
    <div className="cookies-dialog" id="cookies-dialog">
      <div className="container">
        <div className="content">
          <h3 className="title-3">Your privacy matters</h3>

          <div className="d-lg-flex align-items-end">
            <p className="para-1 mr-3">
              We use cookies to provide our services and for analytics and
              marketing. To find out more about our use of cookies, please see
              our Privacy Policy and Cookie and Tracking Notice. By continuing
              to browse our website, you agree to our use of cookies.
              <br />
              <a href="#">Settings</a>
            </p>

            <div className="buttons text-right">
              <button
                type="button"
                className="btn btn-fill-primary btn-sm shadow-off"
                id="cookies-dialog-btn"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
