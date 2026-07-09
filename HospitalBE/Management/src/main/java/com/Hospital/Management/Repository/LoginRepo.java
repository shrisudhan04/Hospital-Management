package com.Hospital.Management.Repository;

import com.Hospital.Management.Entity.Login;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LoginRepo extends JpaRepository<Login,Long> {
    Optional<Login> findByEmail(String email);
}
