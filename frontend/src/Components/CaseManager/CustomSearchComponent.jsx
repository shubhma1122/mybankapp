import React from 'react';

const CustomSearchComponent = ({ 
  value, 
  onChange, 
  placeholder = "Search...", 
  xy ,
}) => {
  return (
    <div 
      className="custom-search-container"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        width: xy.x > 1400 ? "330px" : xy.x > 1100 ? "170px" : "110px",
        flexGrow: xy.x > 1100 ? 0 : 1,
        height: '40px',
        border: '1px solid #E9ECEF',
        borderRadius: '4px',
        backgroundColor: '#fff',
        fontSize: '16px',
        transition: 'border-color 0.2s ease-in-out',
      }}
      onFocus={() => {
        document.querySelector('.custom-search-container').style.borderColor = 'transparent';
      }}
      onBlur={() => {
        document.querySelector('.custom-search-container').style.borderColor = '#E9ECEF';
      }}
    >
      {/* Search Icon */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: '12px',
          paddingRight: '8px',
          pointerEvents: 'none',
        }}
      >
        <svg 
          width="15" 
          height="16" 
          viewBox="0 0 15 16" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M14.7536 14.0706L11.9212 11.2465C12.835 10.0823 13.3309 8.64459 13.329 7.16452C13.329 5.8464 12.9382 4.55789 12.2059 3.46191C11.4736 2.36594 10.4327 1.51173 9.21492 1.00731C7.99714 0.502888 6.65713 0.370908 5.36434 0.62806C4.07155 0.885212 2.88404 1.51995 1.952 2.452C1.01995 3.38404 0.385212 4.57155 0.12806 5.86434C-0.129092 7.15713 0.00288761 8.49714 0.507309 9.71492C1.01173 10.9327 1.86594 11.9736 2.96191 12.7059C4.05789 13.4382 5.3464 13.829 6.66452 13.829C8.14459 13.8309 9.58229 13.335 10.7465 12.4212L13.5706 15.2536C13.6481 15.3317 13.7402 15.3936 13.8417 15.4359C13.9432 15.4782 14.0521 15.5 14.1621 15.5C14.2721 15.5 14.381 15.4782 14.4825 15.4359C14.584 15.3936 14.6761 15.3317 14.7536 15.2536C14.8317 15.1761 14.8936 15.084 14.9359 14.9825C14.9782 14.881 15 14.7721 15 14.6621C15 14.5521 14.9782 14.4432 14.9359 14.3417C14.8936 14.2402 14.8317 14.1481 14.7536 14.0706ZM1.66613 7.16452C1.66613 6.17593 1.95928 5.20955 2.50851 4.38757C3.05774 3.56558 3.83838 2.92493 4.75172 2.54661C5.66506 2.1683 6.67007 2.06931 7.63966 2.26218C8.60925 2.45504 9.49988 2.93109 10.1989 3.63013C10.898 4.32916 11.374 5.21979 11.5669 6.18938C11.7597 7.15898 11.6607 8.16399 11.2824 9.07732C10.9041 9.99066 10.2635 10.7713 9.44148 11.3205C8.6195 11.8698 7.65311 12.1629 6.66452 12.1629C5.33887 12.1629 4.06751 11.6363 3.13013 10.6989C2.19275 9.76154 1.66613 8.49018 1.66613 7.16452Z" 
            fill="#D8D8D8"
          />
        </svg>
      </div>

      {/* Input Field */}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          fontSize: '16px',
          color: '#333',
          backgroundColor: 'transparent',
          paddingRight: '12px',
          height: '100%',
          fontFamily: 'inherit',
        }}
        onFocus={(e) => {
          e.target.parentElement.style.borderColor = 'transparent';
        }}
        onBlur={(e) => {
          e.target.parentElement.style.borderColor = '#E9ECEF';
        }}
      />

      <style jsx>{`
        .custom-search-container:focus-within {
          border-color: transparent !important;
        }
        
        .custom-search-container input::placeholder {
          color: #999;
          opacity: 1;
        }
        
        .custom-search-container input:focus::placeholder {
          color: #ccc;
        }
      `}</style>
    </div>
  );
};

export default CustomSearchComponent;
