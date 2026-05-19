import { supabase } from "../utils/supabase";

export async function getExpenses(){

    const { data,error } = await supabase

    .from("expenses")

    .select("*");

    return {

        data,

        error

    };

}

export async function createExpense(

expense

){

    const { data,error } = await supabase

    .from("expenses")

    .insert([expense])

    .select();

    return {

        data,

        error

    };

}

export async function deleteExpenseService(

id

){

    const { error } = await supabase

    .from("expenses")

    .delete()

    .eq("id",id);

    return error;

}