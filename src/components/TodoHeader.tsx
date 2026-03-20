import React, { ReactElement } from "react";

type WithLoading = {
  loading: boolean;
};

type TodoHeaderProps = {
  children: ReactElement<WithLoading> | ReactElement<WithLoading>[];
  loading: boolean;
};

function TodoHeader({ children, loading }: TodoHeaderProps) {
  return (
    <header>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { loading }),
      )}
    </header>
  );
}

export { TodoHeader };
