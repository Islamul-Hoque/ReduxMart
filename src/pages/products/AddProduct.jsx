import React from "react";
import { useForm } from "react-hook-form"
import { useDispatch } from "react-redux";
import { addProduct } from "../../redux/features/products/productSlice";

const AddProduct = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const dispatch = useDispatch();

    const onSubmit = (data) => {
        dispatch(addProduct(data))
    }


    return (
        <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-black">
                Add New Product!
            </h2>

            
        </div>
    );
};

export default AddProduct;