In this project, let's build a **ShoppingCart** by applying the concepts we have
learned till now.

### Refer to the image below:

<br/>
<div style="text-align: center;">
    <img src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718622463/Cart-video_xvo7ow.gif" alt="Shopping cart" style="max-width:80%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
</div>
<br/>

### Design Files

<details>
<summary>Click to view</summary>

- [Extra Small (Size < 576px) and Small (Size >=
  576px)]https://res.cloudinary.com/dpvbaiyus/image/upload/v1719202444/cartsmall_ikszpx.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >=
  1200px)]https://res.cloudinary.com/dpvbaiyus/image/upload/v1718622650/cart_nnv4bm.png

</details>

### Set Up Instructions

<details>
<summary>Click to view</summary>

- Download dependencies by running `npm install`
- Start up the app using `npm run dev`
</details>

### Completion Instructions

<details>
<summary>Functionality to be added</summary>
<br/>

The app must have the following functionalities

- Initially the count of the Items in Cart should be 0
- When **Add to Cart** button is clicked the count of the Items in Cart should
  be incremented by 1
- When **Remove from Cart** button is clicked the count of the Items in Cart
  should be decremented by 1
- When **Remove from Cart** button is clicked the count of the Items in Cart
  should be decremented by 1 but not below **Zero**

</details>

<details>
<summary>Implementation Files</summary>
<br/>

Use these files to complete the implementation:

- `src/components/ShoppingCart/index.jsx`
- `src/components/ShoppingCart/index.css`
- `src/main.jsx`
- `src/actions/cartActions.js`
- `src/reducers/cartReducer.js`
- `src/App.jsx`
</details>

### Quick Tips

<details>
<summary>Click to view</summary>
<br>

- You can use the below cursor CSS property for buttons to set the type of mouse
  cursor, to show when the mouse pointer is over an element,

  ```
    cursor: pointer;
  ```

  <br/>
   <img src="https://assets.ccbp.in/frontend/content/react-js/cursor-pointer-img.png" alt="cursor pointer" style="width:100px" />

</details>

### Resources

<details>
<summary>Image URLs</summary>

- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718272383/cart_zi5vew.png](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718272383/cart_zi5vew.png)
  alt should be **Shopping Cart**

</details>

<details>
<summary>Colors</summary>

<br/>

<div style="background-color: #ffffff ; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>
<div style="background-color: #1e3a8a ; width: 150px; padding: 10px; color: white">Hex: #1e3a8a</div>
<div style="background-color: #162d5b ; width: 150px; padding: 10px; color: white">Hex:#162d5b</div>

</details>

<details>
<summary>Font-families</summary>

- Roboto

</details>

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/components` directory.
> - Don't change the component folder names as those are the files being
>   imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a
>   look at the Cheat Sheets.
