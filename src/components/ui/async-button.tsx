import * as React from "react";
import { Loader2, Check, AlertCircle } from "lucide-react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AsyncButtonProps extends ButtonProps {
  isLoading?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  loadingText?: string;
  successText?: string;
  errorText?: string;
}

export const AsyncButton = React.forwardRef<HTMLButtonElement, AsyncButtonProps>(
  ({ 
    children, 
    isLoading, 
    isSuccess, 
    isError, 
    loadingText = "Processing...", 
    successText = "Success!", 
    errorText = "Error", 
    className,
    disabled,
    ...props 
  }, ref) => {
    return (
      <Button
        ref={ref}
        disabled={disabled || isLoading || isSuccess}
        className={cn(
          "transition-all duration-300 min-w-[120px]",
          isSuccess && "bg-green-500 border-green-500 hover:bg-green-600 text-white",
          isError && "bg-red-500 border-red-500 hover:bg-red-600 text-white",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {loadingText}
          </>
        ) : isSuccess ? (
          <>
            <Check className="mr-2 h-4 w-4" />
            {successText}
          </>
        ) : isError ? (
          <>
            <AlertCircle className="mr-2 h-4 w-4" />
            {errorText}
          </>
        ) : (
          children
        )}
      </Button>
    );
  }
);
AsyncButton.displayName = "AsyncButton";
