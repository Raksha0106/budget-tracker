package com.budget.budget_tracker.controller;

import com.budget.budget_tracker.model.Transaction;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {

    private List<Transaction> transactions = new ArrayList<>();
    private int counter = 1;

    // READ all
    @GetMapping
    public List<Transaction> getAll() {
        return transactions;
    }

    // CREATE
    @PostMapping
    public Transaction add(@RequestBody Transaction transaction) {
        transaction.setId(counter++);
        transactions.add(transaction);
        return transaction;
    }

    // UPDATE
    @PutMapping("/{id}")
    public Transaction update(@PathVariable int id, @RequestBody Transaction updated) {
        for (Transaction t : transactions) {
            if (t.getId() == id) {
                t.setDescription(updated.getDescription());
                t.setAmount(updated.getAmount());
                t.setType(updated.getType());
                return t;
            }
        }
        return null;
    }

    // DELETE
    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id) {
        transactions.removeIf(t -> t.getId() == id);
        return "Deleted transaction with id " + id;
    }
}
