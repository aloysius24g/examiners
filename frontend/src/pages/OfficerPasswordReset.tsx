import * as yup from 'yup';
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import apiClient from "@/lib/axiosClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import FormikErrorField from "@/components/formikFieldError";
import passwordResetValidator from '../validators/passwordResetValidators';

import type { NsResetPasswordDTO } from '../../../backend/src/controllers/nsUserController';
import { useState } from "react";
import { Eye } from "lucide-react";

const nsPasswordResetValidator = passwordResetValidator.pick(['newPassword'])
      .shape({
        userName: yup.string().required() 
      })

export function OfficerPasswordReset() {

  const [passVisible, setPassVisible] = useState(false);

  const mut = useMutation({
    mutationFn: async (v: NsResetPasswordDTO) => {
      const res = await apiClient.put<undefined>(
        "/officers/passwords",
        v
      );

      return res.data;
    },
  });

  const fs = useFormik({
    initialValues: {
      userName: "",
      newPassword: "",
    },
    validationSchema: nsPasswordResetValidator, 
    onSubmit: vo => {
      const v = nsPasswordResetValidator.cast(vo);
      const apiCallPromise = mut.mutateAsync(v);

      toast.promise(apiCallPromise, {
        loading: "Resetting password.",
        error: (e) =>
          e.response?.data?.message ?? "Something went wrong",
        success: "Password reset successfully.",
      });
    },
  });

  return (
    <div className="flex grow items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-3">
          <CardTitle className="text-center">
            Office Account Password Reset
          </CardTitle>
          <Separator />
        </CardHeader>

        <CardContent>
          <form className="space-y-6">

            <div className="space-y-2">
              <Label htmlFor="userName">
                Username
              </Label>

              <div className='flex gap-1'>
                <Input
                  id="userName"
                  name="userName"
                  value={fs.values.userName}
                  onChange={fs.handleChange}
                  onBlur={fs.handleBlur}
                />
                </div>

              <FormikErrorField
                name="userName"
                formikState={fs}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">
                New Password
              </Label>

              <div className='flex gap-1'>
                <Input
                  id="newPassword"
                  name="newPassword"
                  type={passVisible === true ? 'text' : 'password'}
                  value={fs.values.newPassword}
                  onChange={fs.handleChange}
                  onBlur={fs.handleBlur}
                />
                  <Button
                    variant={passVisible === true ? 'default' : 'outline'}
                    type='button'
                    onClick={() => setPassVisible(pre => !pre)}
                  >
                    <Eye/>
                  </Button>
                </div>

              <FormikErrorField
                name="newPassword"
                formikState={fs}
              />
            </div>

          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button
            onClick={() => fs.handleSubmit()}
            type="submit"
            disabled={mut.isPending}
          >
            Reset Password
          </Button>
        </CardFooter>

      </Card>
    </div>
  );
}
