"use client";
import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useForm } from "react-hook-form";

const SignUpPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const logInHandler = async (data) => {
    console.log(data,"data");

    const {data:response, error} = await authClient.signUp.email({
    name: data.name,
    email: data.email,
    password: data.password,
    callbackURL: "/signin"
    });
    console.log("response",response, "Error::",error);
    
    
  };
  return (
    <div className="flex flex-col justify-center items-center text-center my-auto bg-amber-200 py-20 ">
      <h2 className="">Sign Up</h2>
      <Form className="flex w-96 flex-col gap-4" onSubmit={handleSubmit(logInHandler)}>
        {/* Name */}
        <TextField
          isRequired
          type="name"
          validate={(value) => {
            if (value.length < 3) {
              return "Name must be at least 3 characters";
            }
            return null;
          }}
        >
          <Label>Name</Label>
          <Input {...register("name")} placeholder="john" />
          <FieldError>{errors.name?.message}</FieldError>
        </TextField>
        
        {/* email */}
        <TextField
          isRequired
          type="email"
          validate={(value) => {
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
              return "Please enter a valid email address";
            }
            return null;
          }}
        >
          <Label>Email</Label>
          <Input {...register("email")} placeholder="john@example.com" />
          <FieldError />
        </TextField>

        {/* password  */}
        <TextField
          isRequired
          minLength={8}
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Z]/.test(value)) {
              return "Password must contain at least one uppercase letter";
            }
            if (!/[0-9]/.test(value)) {
              return "Password must contain at least one number";
            }
            return null;
          }}
        >
          <Label>Password</Label>
          <Input {...register("password")} placeholder="Enter your password" />
          <Description>
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>
          <FieldError />
        </TextField>

        <div className="flex gap-2">
          <Button type="submit">
            <Check />
            Submit
          </Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
      </Form>
      <p>Already Have an Account..? <Link className="text-blue-600" href={'/signin'}>Sign In</Link></p>
    </div>
  );
};

export default SignUpPage;
