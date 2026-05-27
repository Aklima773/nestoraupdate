

const Title = ({className,children,text="text-6xl"}) => {
    return (
      <>
       <h2 className={`${text} font-bold leading-[120%] tracking-[-2%] ${className}`}>{children}</h2>
      </>
    );
};

export default Title;
