import React from "react";
import LifeCycle from "./Lifecylcle";
class Profile extends React.Component {
  constructor() {
    super();
    this.state = {
      Person: {
        fullName: "Zak Zn",
        bio: "Lorem123Loremloremlorem",
        imgSrc:
          "https://as2.ftcdn.net/jpg/01/24/41/03/1000_F_124410367_M538eQuhp4ItuXE2RVt5m75kODW2nTZz.jpg",
        profession: "Cook",
      },
      Show: true,
      
    };
  }
  

  render() {
    return (
      <div>
        <button onClick={() => this.setState({ Show: !this.state.Show })}>
          {this.state.Show ? "Hide" : "Show"}
        </button>
        {this.state.Show && (
          <>
            <h1>{this.state.Person.fullName}</h1>
            <p>{this.state.Person.bio}</p>
            <img
              style={{ width: "60px" }}
              src={this.state.Person.imgSrc}
              alt="NA"
            ></img>
            <p>Profession: {this.state.Person.profession}</p>
            <LifeCycle/>
          </>
        )}
      </div>
    );
  }
}

export default Profile;