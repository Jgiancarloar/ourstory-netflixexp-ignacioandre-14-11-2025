import React from 'react'

const Gradient = ({ position = 'top'}) => (
    <div
      className={`
        absolute left-0 right-0 ${position}-0
        h-[35%] md:h-[50%]
        bg-linear-to-${position === 'top' ? 'b' : 't'}
        from-[#141414] to-transparent z-10
      `}
    />
  )

export default Gradient