import { Vector2, Vector3 } from "godot";

/**
     * 在GoDotjs中,Vector对象无法直接进行加减乘除运算（GDscript中可以）,为了方便使用，封装了一些方法
     * @function ADD_2d 2D向量加法
     * @function SUB_2d 2D向量减法
     * @function MUL_2d 2D向量乘法
     * @function DIV_2d 2D向量除法
     */
export const GodotMath = {
    /**
     * 2D向量加法    
     * @param args 向量或数字参数列表
     * @returns 向量a+b
     */
    ADD_2d(...args: (Vector2 | number)[]): Vector2 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for ADD_2d method");
        }
        let result: Vector2 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector2) {
                if (b instanceof Vector2) {
                    result = new Vector2(a.x + b.x, a.y + b.y);
                    a = result;
                } else if (typeof b === "number") {
                    result = new Vector2(a.x + b, a.y + b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector2) {
                    result = new Vector2(a + b.x, a + b.y);
                    a = result;
                } else if (typeof b === "number") {
                    result = a + b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector2 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for ADD_2d method");
        }

        return result ;
    },

    /**
     * 2D向量减法
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相减的结果
     */
    SUB_2d(...args: (Vector2 | number)[]): Vector2 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for SUB_2d method");
        }
        let result: Vector2 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector2) {
                if (b instanceof Vector2) {
                    result = new Vector2(a.x - b.x, a.y - b.y);
                    a = result;
                } else if (typeof b === "number") {
                    result = new Vector2(a.x - b, a.y - b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector2) {
                    result = new Vector2(a - b.x, a - b.y);
                    a = result;
                } else if (typeof b === "number") {
                    result = a - b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector2 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for SUB_2d method");
        }
        return result;
    },

    /**
     * 2D向量乘法
     * （当2个向量相乘时，使用各自分向量进行乘法运算）
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相乘的结果
     */
    MUL_2d(...args: (Vector2 | number)[]): Vector2 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for MUL_2d method");
        }
        let result: Vector2 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector2) {
                if (b instanceof Vector2) {
                    result = new Vector2(a.x * b.x, a.y * b.y);
                    a = result;
                } else if (typeof b === "number") {
                    result = new Vector2(a.x * b, a.y * b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector2) {
                    result = new Vector2(a * b.x, a * b.y);
                    a = result;
                } else if (typeof b === "number") {
                    result = a * b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector2 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for MUL_2d method");
        }
        return result;
    },
    /**
     * 2D向量除法
     * （当2个向量相除时，使用各自分向量进行除法运算）
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相除的结果
     */
    DIV_2d(...args: (Vector2 | number)[]): Vector2 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for DIV_2d method");
        }
        let result: Vector2 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector2) {
                if (b instanceof Vector2) {
                    if (b.x === 0 || b.y === 0) {
                        throw new Error("Division by zero in DIV_2d method: vector component is zero");
                    }
                    result = new Vector2(a.x / b.x, a.y / b.y);
                    a = result;
                } else if (typeof b === "number") {
                    if (b === 0) {
                        throw new Error("Division by zero in DIV_2d method");
                    }
                    result = new Vector2(a.x / b, a.y / b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector2) {
                    if (b.x === 0 || b.y === 0) {
                        throw new Error("Division by zero in DIV_2d method: vector component is zero");
                    }
                    result = new Vector2(a / b.x, a / b.y);
                    a = result;
                } else if (typeof b === "number") {
                    if (b === 0) {
                        throw new Error("Division by zero in DIV_2d method");
                    }
                    result = a / b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector2 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for DIV_2d method");
        }
        return result;
    },

    /**
     * 3D向量加法
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相加的结果
     */
    ADD_3d(...args: (Vector3 | number)[]): Vector3 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for ADD_3d method");
        }
        let result: Vector3 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector3) {
                if (b instanceof Vector3) {
                    result = new Vector3(a.x + b.x, a.y + b.y, a.z + b.z);
                    a = result;
                } else if (typeof b === "number") {
                    result = new Vector3(a.x + b, a.y + b, a.z + b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector3) {
                    result = new Vector3(a + b.x, a + b.y, a + b.z);
                    a = result;
                } else if (typeof b === "number") {
                    result = a + b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector3 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for ADD_3d method");
        }
        return result;
    },

    /**
     * 3D向量减法
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相减的结果
     */
    SUB_3d(...args: (Vector3 | number)[]): Vector3 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for SUB_3d method");
        }
        let result: Vector3 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector3) {
                if (b instanceof Vector3) {
                    result = new Vector3(a.x - b.x, a.y - b.y, a.z - b.z);
                    a = result;
                } else if (typeof b === "number") {
                    result = new Vector3(a.x - b, a.y - b, a.z - b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector3) {
                    result = new Vector3(a - b.x, a - b.y, a - b.z);
                    a = result;
                } else if (typeof b === "number") {
                    result = a - b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector3 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for SUB_3d method");
        }
        return result;
    },

    /**
     * 3D向量乘法
     * （当2个向量相乘时，使用各自分向量进行乘法运算）
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相乘的结果
     */
    MUL_3d(...args: (Vector3 | number)[]): Vector3 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for MUL_3d method");
        }
        let result: Vector3 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector3) {
                if (b instanceof Vector3) {
                    result = new Vector3(a.x * b.x, a.y * b.y, a.z * b.z);
                    a = result;
                } else if (typeof b === "number") {
                    result = new Vector3(a.x * b, a.y * b, a.z * b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector3) {
                    result = new Vector3(a * b.x, a * b.y, a * b.z);
                    a = result;
                } else if (typeof b === "number") {
                    result = a * b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector3 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for MUL_3d method");
        }
        return result;
    },

    /**
     * 3D向量除法
     * （当2个向量相除时，使用各自分向量进行除法运算）
     * @param args 向量或数字参数列表
     * @returns 所有参数依次相除的结果
     */
    DIV_3d(...args: (Vector3 | number)[]): Vector3 {
        if (args.length === 0 || args.length === 1) {
            throw new Error("At least two arguments are required for DIV_3d method");
        }
        let result: Vector3 | number | null = null;
        let a = args[0];
        for (let i = 1; i < args.length; i++) {
            let b = args[i];
            if (a instanceof Vector3) {
                if (b instanceof Vector3) {
                    if (b.x === 0 || b.y === 0 || b.z === 0) {
                        throw new Error("Division by zero in DIV_3d method: vector component is zero");
                    }
                    result = new Vector3(a.x / b.x, a.y / b.y, a.z / b.z);
                    a = result;
                } else if (typeof b === "number") {
                    if (b === 0) {
                        throw new Error("Division by zero in DIV_3d method");
                    }
                    result = new Vector3(a.x / b, a.y / b, a.z / b);
                    a = result;
                }
            } else if (typeof a === "number") {
                if (b instanceof Vector3) {
                    if (b.x === 0 || b.y === 0 || b.z === 0) {
                        throw new Error("Division by zero in DIV_3d method: vector component is zero");
                    }
                    result = new Vector3(a / b.x, a / b.y, a / b.z);
                    a = result;
                } else if (typeof b === "number") {
                    if (b === 0) {
                        throw new Error("Division by zero in DIV_3d method");
                    }
                    result = a / b;
                    a = result;
                }
            }
        }
        if (typeof result === "number") {
            throw new Error("The input parameters must contain at least one Vector3 object");
        }
        if (result === null) {
            throw new Error("Invalid arguments for DIV_3d method");
        }
        return result;
    }
};
