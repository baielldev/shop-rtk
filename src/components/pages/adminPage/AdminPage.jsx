import { useForm } from "react-hook-form";
import scss from "./AdminPage.module.scss";
import { usePostProductsMutation } from "../../../features/productApi";

const AdminPage = () => {
  const [postProducts, { isLoading: isPosting, error }] =
    usePostProductsMutation();
  const { register, handleSubmit, formState, reset } = useForm();
  function onSubmit(inputValues) {
    console.log(inputValues);
    handlePost(inputValues);
    reset({ name: "", price: "", image: "", category: "", description: "" });
  }
  const nameError = formState.errors.name?.message;
  const priceError = formState.errors.price?.message;
  const imageError = formState.errors.image?.message;
  const categoryError = formState.errors.category?.message;
  const descrError = formState.errors.description?.message;

  async function handlePost(body) {
    await postProducts(body).unwrap();
  }

  return (
    <div className={scss.AdminPage}>
      <div className="container">
        <div className={scss.content_title}>
          <h1>Admin</h1>
        </div>

        <div className={scss.content}>
          <div className={scss.inputs}>
            <form onSubmit={handleSubmit(onSubmit)} className={scss.form}>
              <input
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters long",
                  },
                })}
                type="text"
                placeholder="Name product"
              />
              {nameError && (
                <p style={{ color: "red", fontSize: "14px" }}>{nameError}</p>
              )}
              <input
                {...register("price", {
                  required: "Price is required",
                  pattern: {
                    value: /^\d+(\.\d{1,2})?$/,
                    message: "Price must be a valid number",
                  },
                })}
                type="text"
                placeholder="Price"
              />
              {priceError && (
                <p style={{ color: "red", fontSize: "14px" }}>{priceError}</p>
              )}

              <input
                {...register("image", {
                  required: "Image URL is required",
                  pattern: {
                    value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/,
                    message:
                      "Image URL must be a valid image format (png, jpg, jpeg, gif, webp)",
                  },
                })}
                type="text"
                placeholder="URL img"
              />
              {imageError && (
                <p style={{ color: "red", fontSize: "14px" }}>{imageError}</p>
              )}
              <input
                {...register("category", {
                  required: "Category is required",
                  minLength: {
                    value: 3,
                    message: "Category must be at least 3 characters long",
                  },
                })}
                type="text"
                placeholder="Category product"
              />
              {categoryError && (
                <p style={{ color: "red", fontSize: "14px" }}>
                  {categoryError}
                </p>
              )}
              <textarea
                {...register("description", {
                  required: "Description is required",
                  minLength: {
                    value: 10,
                    message: "Description must be at least 10 characters long",
                  },
                })}
                placeholder="Description product"
              ></textarea>
              {descrError && (
                <p style={{ color: "red", fontSize: "14px" }}>{descrError}</p>
              )}
              <button type="submit">
                {isPosting ? "Creating..." : "Add Product"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
